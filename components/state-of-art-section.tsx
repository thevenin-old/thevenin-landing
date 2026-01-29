'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { SectionWrapper } from './section-wrapper'
import { SectionHeader } from './section-header'

const technologies = [
  {
    category: 'Reduced attack surface',
    items: [
      { name: 'Talos Linux', logo: '/states-art/talos.png' },
      { name: 'Infisical', logo: '/states-art/infisical.png' },
      { name: 'Ory', logo: '/states-art/ory.png' },
    ]
  },
  {
    category: 'Network and Workload Isolation',
    items: [
      { name: 'Cilium', logo: '/states-art/cilium.png' },
      { name: 'Istio', logo: '/states-art/istio.png' },
      { name: 'Gvisor', logo: '/states-art/gvisor.png' },
    ]
  },
  {
    category: 'Threat discovery and policy enforcement',
    items: [
      { name: 'Trivy', logo: '/states-art/trivy.png' },
      { name: 'Tetragon', logo: '/states-art/tetragon.png' },
      { name: 'Kyverno', logo: '/states-art/kyverno.png' },
    ]
  },
  {
    category: 'Monitoring and Logging',
    items: [
      { name: 'Hubble', logo: '/states-art/hubble.png' },
      { name: 'OpenTelemetry', logo: '/states-art/open-telemetry.png' },
      { name: 'Grafana Loki', logo: '/states-art/grafana-loki.png' },
    ]
  },
]

export function StateOfArtSection() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)

  return (
    <SectionWrapper background="default" id="technologies" className="relative">
      {/* Dark background overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader
          title={
            <span className="bg-linear-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
              Built for Scale. Designed for Safety.
            </span>
          }
          description="Leveraging battle-tested technologies to deliver secure, enterprise-grade infrastructure at scale."
        />
      </motion.div>

      {/* Technologies Grid with Categories */}
      <div className="max-w-6xl mx-auto space-y-12">
        {technologies.map((section, sectionIndex) => (
          <motion.div
            key={section.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
          >
            {/* Category Grid */}
            <div className="grid grid-cols-3 gap-6 md:gap-8">
              {section.items.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onHoverStart={() => setHoveredTech(tech.name)}
                  onHoverEnd={() => setHoveredTech(null)}
                  className="relative group"
                >
                  <div className="flex flex-col items-center justify-center space-y-3 p-4 md:p-6">
                    {/* Logo Container */}
                    <motion.div
                      className="relative w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex items-center justify-center"
                      animate={{
                        scale: hoveredTech === tech.name ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      {/* Glow effect on hover */}
                      {hoveredTech === tech.name && (
                        <motion.div
                          className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        />
                      )}
                      <Image
                        src={tech.logo}
                        alt={tech.name}
                        width={96}
                        height={96}
                        className="object-contain w-full h-full relative z-10 transition-transform duration-300"
                      />
                    </motion.div>

                    {/* Name */}
                    <motion.p
                      className="text-sm md:text-base font-semibold text-foreground text-center transition-colors"
                      animate={{
                        color: hoveredTech === tech.name ? 'rgb(205, 255, 140)' : 'currentColor',
                      }}
                    >
                      {tech.name}
                    </motion.p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Category Label - positioned below the grid */}
            <div className="relative mt-6">
              <div className="w-full h-px bg-border/50" />
              <div className="absolute left-1/2 -translate-x-1/2 -top-3 px-4 bg-background">
                <p className="text-sm md:text-base font-medium text-muted-foreground whitespace-nowrap">
                  {section.category}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
