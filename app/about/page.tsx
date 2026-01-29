import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { BreadcrumbSchema } from '@/components/structured-data'
import { Linkedin } from 'lucide-react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - Meet the Thevenin Team',
  description: 'Learn about Thevenin\'s mission to democratize enterprise-grade infrastructure. Meet our experienced team of platform engineers and developers.',
  alternates: {
    canonical: 'https://thevenin.io/about',
  },
  openGraph: {
    title: 'About Us - Meet the Thevenin Team',
    description: 'Learn about Thevenin\'s mission to democratize enterprise-grade infrastructure.',
    url: 'https://thevenin.io/about',
  },
}

export default function AboutPage() {
  const team = [
    {
      name: 'Gabriel Olivieri',
      role: 'CEO, Founder',
      description: '8 years of experience in Platform/DevOps Engineering',
      credentials: [
        'Executive MBA Candidate',
        'Certified Kubernetes and AWS Engineer',
        'Thorough experience developing cloud infrastructure and internal development platforms in a wide range of industries and scales'
      ],
      image: '/teams/gabriel.png',
      linkedin: 'https://www.linkedin.com/in/gabriel-olivieri-cervilla/',
    },
    {
      name: 'Tomás González',
      role: 'CXO, Co-Founder',
      description: '11 years of experience in Software Development',
      credentials: [
        'Specialized in Frontend Development and User Experiences',
        'Thorough experience with developing and managing B2B SaaS products under compliance standards',
        'Leading technical workflows to achieve and maintain ISO 27001 and SOC2 certifications.'
      ],
      image: '/teams/tomas.png',
      linkedin: 'https://www.linkedin.com/in/tomas-gonzalez-silva',
    },
    {
      name: 'Gabriela Pérez',
      role: 'PR & Brand Designer',
      description: 'Founder of Ghala Studio',
      credentials: [
        'Specialized in brand strategy, communication, and visual identity systems',
        'Experienced in creative and art direction and developing brand experiences across different media'
      ],
      image: '/teams/gabriela.png',
      linkedin: 'https://www.linkedin.com/in/gabypvisual/',
    },
  ]

  const specialMembers = [
    {
      name: 'Sebastian Gonzalez',
      role: 'CFO & Accountant',
      description: 'Certified Public Accountant managing financial operations, contract administration, and HR processes',
      credentials: [
        'Financial strategy and planning',
        'Contract management and legal documentation',
        'Human resources administration and compliance',
        'Accounting and financial reporting'
      ],
      linkedin: 'https://www.linkedin.com/in/sebastian-gonzalez-49b996285/',
    },
  ]

  const advisors = [
    {
      name: 'Keith Camilleri',
      role: 'Mentor',
      description: '10 years creating and Scaling Companies',
      credentials: [
        'Has been CEO, CTO and COO of multiple different enterprises',
        'Serial Founder and owner of 20+ companies in the fintech and compliance market'
      ],
      linkedin: 'https://www.linkedin.com/in/keithcamilleri/',
    },
    {
      name: 'María Antonia Cervilla',
      role: 'Mentor',
      description: 'PhD in Innovation and Business Development',
      credentials: [
        'Has mentored multiple Startups in IESA EmprendeTech Program',
        'ex Vice President of PTS Tech Park'
      ],
      linkedin: 'https://www.linkedin.com/in/mar%C3%ADa-antonia-cervilla-ruano-02862394/',
    },
  ]

  return (
    <>
      <BreadcrumbSchema 
        items={[
          { name: 'Home', url: 'https://thevenin.io' },
          { name: 'About', url: 'https://thevenin.io/about' }
        ]} 
      />
      <main className="min-h-screen">
        <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-5xl font-bold leading-tight text-balance lg:text-6xl">
              Building the Future of
              <span className="text-primary"> Infrastructure</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              We&apos;re a team of infrastructure engineers, developers, and cloud experts on a mission 
              to simplify deployment and scaling for every developer.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="font-heading text-4xl font-bold">Meet the Team</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The people building Thevenin
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="group relative overflow-hidden rounded-lg border border-border/40 bg-muted/20 transition-all hover:border-border/60"
                >
                  {member.image ? (
                    <div className="aspect-square overflow-hidden bg-black">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="aspect-square flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                      <div className="text-6xl font-bold text-primary/40">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <h3 className="font-heading text-xl font-bold">{member.name}</h3>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-border/40 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-primary font-medium">{member.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{member.description}</p>
                    <ul className="mt-3 space-y-1">
                      {member.credentials.map((credential, index) => (
                        <li key={index} className="text-xs text-muted-foreground">
                          • {credential}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Members Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="font-heading text-4xl font-bold">Special Members</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Key contributors to Thevenin&apos;s success
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {specialMembers.map((member) => (
                <div
                  key={member.name}
                  className="group relative overflow-hidden rounded-lg border border-border/40 bg-card transition-all hover:border-border/60"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <h3 className="font-heading text-xl font-bold">{member.name}</h3>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-border/40 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-primary font-medium">{member.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{member.description}</p>
                    <ul className="mt-3 space-y-1">
                      {member.credentials.map((credential, index) => (
                        <li key={index} className="text-xs text-muted-foreground">
                          • {credential}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
    </>
  )
}
