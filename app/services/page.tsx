import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SectionWrapper } from "@/components/section-wrapper";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { ServicePathway, type ServiceStep } from "@/components/service-pathway";
import { Cloud, Wrench, ShieldCheck, ArrowRight, Workflow } from "lucide-react";
import { PremiumIcon } from "@/components/premium-icon";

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
  const steps: ServiceStep[] = [
    {
      icon: Cloud,
      title: "Infrastructure Tailoring",
      description:
        "We deploy directly into your own cloud and integrate with your corporate systems and network controls.",
      bullets: [
        "Deploy in AWS, Google Cloud, Azure, or on-prem",
        "Integrations with LDAP, SCM, DNS, VPN, and SSO",
        "Data sovereignty and security boundaries by design",
      ],
      pill: "Your cloud, your controls",
      meta: ["AWS", "Google Cloud", "Azure", "On-prem"],
    },
    {
      icon: Wrench,
      title: "DevSecOps On-boarding and Training",
      description:
        "We create DevSecOps golden paths and onboard your teams to align with ISO 27001 and SOC 2 development directives.",
      bullets: [
        "Golden paths, standards, and reusable templates",
        "Team enablement and secure delivery workflows",
        "Audit-ready practices embedded in daily work",
      ],
      pill: "Golden paths",
      meta: ["ISO 27001", "SOC 2"],
    },
    {
      icon: ShieldCheck,
      title: "Thevenin: Your Org’s Internal Platform",
      description:
        "We deliver an internal development platform tailored to your organization, automating operations and enabling developers to be autonomous without risks.",
      bullets: [
        "Standardized self-service deployments",
        "Automated controls for secure supply chain",
        "Enterprise governance with developer speed",
      ],
      pill: "Internal Platform",
      meta: ["Developer autonomy", "Governed velocity"],
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <SectionWrapper background="gradient" className="pt-20 md:pt-24 pb-12 md:pb-14">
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
      <SectionWrapper background="default" className="pt-4 pb-12 md:pt-8 md:pb-20">
        <ServicePathway steps={steps} />

        <div className="mt-10 text-center text-muted-foreground">
          <p className="text-base md:text-lg">
            Not sure what you need? Tell us your goals and constraints, and we’ll recommend the shortest path.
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
