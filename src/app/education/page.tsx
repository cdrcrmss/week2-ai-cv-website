import { Card, CardHeader, CardTitle } from "@/components/ui/card"

interface EducationItem {
  institution: string
  level: string
  program?: string
  year: string
  status: string
}

const education: EducationItem[] = [
  {
    institution: "St. Paul University Philippines",
    level: "College",
    program: "Bachelor of Science in Information Technology (BSIT)",
    year: "2023 - Present",
    status: "Currently Enrolled"
  },
  {
    institution: "University of Perpetual Help System Laguna - Isabela Campus",
    level: "Senior High School",
    program: "Technical-Vocational-Livelihood - Information and Communications Technology (TVL-ICT)",
    year: "2022 - 2023",
    status: "Graduated with Honors"
  },
  {
    institution: "University of Perpetual Help System Laguna - Isabela Campus",
    level: "Elementary Education",
    year: "2016 - 2017",
    status: "Graduated"
  }
]

export default function EducationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Education</h1>
        <p className="text-muted-foreground mt-2">
          My academic journey and educational background.
        </p>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="text-xl">{edu.institution}</CardTitle>
              <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-muted-foreground mt-1">
                <span>{edu.level} {edu.program && `• ${edu.program}`}</span>
                <span className="mt-1 sm:mt-0">{edu.year}</span>
              </div>
              <div className="mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {edu.status}
                </span>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
