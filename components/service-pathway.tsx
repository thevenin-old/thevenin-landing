import React from "react";
import { LucideIcon } from "lucide-react";
import { PremiumIconBadge } from "@/components/premium-icon";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

export type ServiceStep = {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  pill?: string;
  meta?: string[];
};

type ServicePathwayProps = {
  steps: ServiceStep[];
};

export function ServicePathway({ steps }: ServicePathwayProps) {
  return (
    <div className="relative">
      <DesktopPathway steps={steps} />
      <MobilePathway steps={steps} />
    </div>
  );
}

function DesktopPathway({ steps }: ServicePathwayProps) {
  return (
    <div className="relative hidden lg:block">
      <div className="flex items-center justify-center gap-0">
        {steps.map((step, index) => (
          <React.Fragment key={step.title}>
            <div
              className="relative flex-1"
              style={{ 
                transform: `translateY(${index * -60}px)`,
                maxWidth: '380px'
              }}
            >
              <StepCard step={step} index={index} layout="desktop" />
            </div>
            {index < steps.length - 1 && (
              <div 
                className="flex items-center gap-1 px-4"
                style={{ transform: `translateY(${index * -60 + 30}px)` }}
              >
                <ChevronRight className="h-8 w-8 text-primary" strokeWidth={3} />
                <ChevronRight className="h-8 w-8 text-primary -ml-4" strokeWidth={3} />
                <ChevronRight className="h-8 w-8 text-primary -ml-4" strokeWidth={3} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function MobilePathway({ steps }: ServicePathwayProps) {
  return (
    <div className="relative flex flex-col gap-8 lg:hidden">
      {steps.map((step, index) => (
        <div key={step.title} className="relative">
          <StepCard step={step} index={index} layout="mobile" />
        </div>
      ))}
    </div>
  );
}

type StepCardProps = {
  step: ServiceStep;
  index: number;
  layout: "desktop" | "mobile";
};

function StepCard({ step, index, layout }: StepCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/50 bg-card/90 backdrop-blur p-6 transition-all duration-300",
        "hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10",
      )}
    >
      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3 pb-3 border-b border-border/30">
          <PremiumIconBadge
            icon={step.icon}
            size="sm"
            className="border-primary/30 bg-primary/10"
            iconClassName="text-primary"
          />
          <div className="flex items-center gap-2 flex-wrap">
            <Badge
              variant="outline"
              className="border-primary/40 bg-primary/10 text-primary text-xs px-2 py-0.5"
            >
              Step {index + 1}
            </Badge>
            {step.pill && (
              <Badge
                variant="outline"
                className="border-primary/30 bg-primary/5 text-primary/90 text-xs px-2 py-0.5"
              >
                {step.pill}
              </Badge>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-primary leading-tight">
          {step.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-foreground/90 leading-relaxed">
          {step.description}
        </p>

        {/* Meta badges */}
        {step.meta && step.meta.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {step.meta.map((item) => (
              <Badge
                key={item}
                variant="outline"
                className="border-primary/30 bg-background text-primary text-xs px-2.5 py-0.5"
              >
                {item}
              </Badge>
            ))}
          </div>
        )}

        {/* Bullets */}
        <ul className="space-y-2 text-sm text-foreground/85 pt-2">
          {step.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5 items-start">
              <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
