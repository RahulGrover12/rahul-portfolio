"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Sparkles,
  Database,
  Wrench,
  Star,
} from "lucide-react";

interface SkillCategory {
  id: string;
  title: string;
  icon: typeof Layout;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python", "Go", "Java", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    icon: Layout,
    skills: ["React", "Next.js", "React Native", "Redux", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "Go", "PHP", "REST APIs", "WebSockets"],
  },
  {
    id: "ai",
    title: "AI & LLM",
    icon: Sparkles,
    skills: ["LLMs", "AI Agents", "Agentic Tool-Calling", "MCP", "Realtime Multimodal", "OpenAI Realtime"],
  },
  {
    id: "databases",
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "Redis", "Elasticsearch"],
  },
  {
    id: "tools",
    title: "Tools & Infra",
    icon: Wrench,
    skills: ["Git", "Docker", "AWS", "Linux", "Grafana", "Swagger", "Postman"],
  },
];

const bestAt = [
  "Applying practical AI — LLMs, agents, and realtime multimodal — to real product problems",
  "Owning revenue-critical backend systems: monetization, payments, and renewals",
  "Optimizing performance and SQL queries to cut cost and CPU at scale",
];

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-secondary/30">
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
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life, from frontend interfaces
            to robust backend systems.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
                whileHover={{ y: -4 }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary">
                    <category.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.1 + skillIndex * 0.05,
                      }}
                      className="px-3 py-1.5 rounded-lg bg-secondary text-sm text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* What I'm Best At */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-card-foreground">
                What I&apos;m Best At
              </h3>
            </div>
            <ul className="space-y-3">
              {bestAt.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3 text-muted"
                >
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent flex-shrink-0 mt-2" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
