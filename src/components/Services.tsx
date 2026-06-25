"use client";

import { motion } from "framer-motion";
import { Server, Smartphone, Sparkles, Database } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Backend & API Development",
    description:
      "Building robust server-side applications and RESTful APIs that power modern applications.",
    features: [
      "RESTful API design & implementation",
      "Node.js, Go, PHP, Java backends",
      "Database design & optimization",
      "Third-party API integrations",
      "Performance tuning & caching",
    ],
  },
  {
    icon: Sparkles,
    title: "AI & LLM Integration",
    description:
      "Bringing practical AI into real products — agents, tool-calling, and realtime multimodal experiences.",
    features: [
      "LLM-powered features & agents",
      "Agentic tool-calling & MCP tool registries",
      "Realtime multimodal (voice/vision) pipelines",
      "LLM evaluation & scoring workflows",
      "Anti-fraud & evidence-gating checks",
    ],
  },
  {
    icon: Smartphone,
    title: "React Native Development",
    description:
      "Creating polished, performant cross-platform mobile applications for iOS and Android.",
    features: [
      "Cross-platform mobile apps",
      "Native module integration",
      "State management (Redux, Context)",
      "Push notifications & deep linking",
      "App Store & Play Store deployment",
    ],
  },
  {
    icon: Database,
    title: "Automation & Data Debugging",
    description:
      "Automating repetitive tasks and debugging complex data issues in MySQL databases.",
    features: [
      "SQL query optimization",
      "Data integrity debugging",
      "Automated data pipelines",
      "Cron jobs & scheduled tasks",
      "Log analysis & monitoring",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            What I <span className="gradient-text">Do</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Specialized in backend systems, applied AI, and mobile development.
            Here&apos;s how I can help bring your ideas to life.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
                whileHover={{ y: -4 }}
              >
                {/* Icon */}
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary mb-6 group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-300">
                  <service.icon className="w-8 h-8" />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">
                  {service.title}
                </h3>
                <p className="text-muted mb-6">{service.description}</p>

                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
