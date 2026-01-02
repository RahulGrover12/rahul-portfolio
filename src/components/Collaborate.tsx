"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, Users, ArrowRight } from "lucide-react";

const opportunities = [
  {
    icon: Briefcase,
    title: "Freelance Projects",
    description:
      "Need a backend system, API integration, or mobile app? I'm available for project-based work.",
  },
  {
    icon: Code2,
    title: "Full-Time Roles",
    description:
      "Looking for SDE roles focused on backend, React Native, or full-stack development.",
  },
  {
    icon: Users,
    title: "Open Source",
    description:
      "Interested in contributing to meaningful open-source projects. Let's connect.",
  },
];

export function Collaborate() {
  const handleScroll = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="collaborate" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Let&apos;s Build <span className="gradient-text">Together</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Open to freelance projects, full-time opportunities, and interesting collaborations.
          </p>
        </motion.div>

        {/* Opportunity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {opportunities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 text-center"
                whileHover={{ y: -4 }}
              >
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-card-foreground">
                  {item.title}
                </h3>
                <p className="text-muted text-sm">{item.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <motion.button
            onClick={handleScroll}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
