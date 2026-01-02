"use client";

import { motion } from "framer-motion";
import { Server, Smartphone, Cog, Database } from "lucide-react";

const stats = [
  {
    icon: Server,
    title: "Production Experience",
    description: "Built & maintained production systems at scale",
  },
  {
    icon: Database,
    title: "Systems & APIs",
    description: "API integrations & backend automation",
  },
  {
    icon: Smartphone,
    title: "Mobile (React Native)",
    description: "Cross-platform mobile app development",
  },
  {
    icon: Cog,
    title: "Automation/CRM",
    description: "SuiteCRM customization & workflow automation",
  },
];

export function Stats() {
  return (
    <section id="stats" className="py-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">
                      {stat.title}
                    </h3>
                    <p className="text-sm text-muted">{stat.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
