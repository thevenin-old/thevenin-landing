import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SectionWrapper } from "@/components/section-wrapper";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Cloud, Wrench, ShieldCheck, ArrowRight, Workflow } from "lucide-react";
import { PremiumIcon, PremiumIconBadge } from "@/components/premium-icon";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Professional services to deploy Thevenin in your cloud, run your operations, and get audit-ready for ISO 27001 and SOC 2.",
  alternates: {
    canonical: "https://thevenin.io/services",
  },
  openGraph: {
    title: "Services - Thevenin",
    description:
      "Deploy Thevenin in your cloud, get DevOps/Operations support, and prepare for ISO 27001 & SOC 2.",
    url: "https://thevenin.io/services",
  },
};

export default function ServicesPage() {
  const offerings = [
    {
      icon: Cloud,
      title: "Infrastructure Tailoring",
      description:
        "We deploy directly into your own cloud and integrate with your corporate systems and network controls.",
      bullets: [
        "Deploy in AWS, Google Cloud, Azure, or on‑prem",
        "Integrations with LDAP, SCM, DNS, VPN, and SSO",
        "Data sovereignty and security boundaries by design",
      ],
      gradient: "from-primary/10 via-transparent to-transparent",
    },
    {
      icon: Wrench,
      title: "DevSecOps On‑boarding and Training",
      description:
        "We create DevSecOps golden paths and onboard your teams to align with ISO 27001 and SOC 2 development directives.",
      bullets: [
        "Golden paths, standards, and reusable templates",
        "Team enablement and secure delivery workflows",
        "Audit‑ready practices embedded in daily work",
      ],
      gradient: "from-primary/10 via-transparent to-transparent",
    },
    {
      icon: ShieldCheck,
      title: "Thevenin: Your Org’s Internal Platform",
      description:
        "We deliver an internal development platform tailored to your organization, automating operations and enabling developers to be autonomous without risks.",
      bullets: [
        "Standardized self‑service deployments",
        "Automated controls for secure supply chain",
        "Enterprise governance with developer speed",
      ],
      gradient: "from-primary/10 via-transparent to-transparent",
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <SectionWrapper background="gradient" className="pt-20 md:pt-24">
        <SectionHeader
          badge="Professional Services"
          badgeIcon={Workflow}
          title={
            <>
              Building your <span className="text-primary">golden path</span>{" "}
              to production
            </>
          }
          description="A comprehensive transformation designed to give your organization total ownership of the software supply chain."
        />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="cta"
            size="xl"
            className="w-full sm:w-auto"
            asChild
          >
            <a href="https://calendar.app.google/TXVBHXEF53mZ7YZB7" target="_blank" rel="noopener noreferrer">
              Book a consultation
              <PremiumIcon
                icon={ArrowRight}
                size="sm"
                className="ml-2 transition-transform group-hover:translate-x-1 text-inherit"
              />
            </a>
          </Button>
        </div>
      </SectionWrapper>

      {/* Offerings */}
      <SectionWrapper background="default" className="pb-10 md:pt-6 md:pb-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {offerings.map((o) => (
            <div
              key={o.title}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/70 backdrop-blur-sm p-6 md:p-7 transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1"
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${o.gradient} opacity-60`}
              />
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-5">
                  <PremiumIconBadge
                    icon={o.icon}
                    className="group-hover:border-primary/30 group-hover:bg-primary/10"
                    iconClassName="group-hover:text-primary"
                  />
                </div>
                <h2 className="text-xl md:text-2xl font-bold mb-3">
                  {o.title}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                  {o.description}
                </p>

                <ul className="space-y-2 mt-auto">
                  {o.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-foreground/80"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary/40 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center text-muted-foreground">
          <p className="text-base md:text-lg">
            Not sure what you need? Tell us your goals and constraints, we’ll
            recommend the shortest path.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="ctaSecondary"
              size="xl"
              className="w-full sm:w-auto"
              asChild
            >
              <a href="/contact">
                Get a tailored recommendation
                <PremiumIcon
                  icon={ArrowRight}
                  size="sm"
                  className="ml-2 transition-transform group-hover:translate-x-1 text-inherit"
                />
              </a>
            </Button>
          </div>
        </div>
      </SectionWrapper>

      <Footer />
    </main>
  );
}
