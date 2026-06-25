"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";

interface ExperienceItem {
  id: string;
  type: "work" | "education";
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    id: "magicpin",
    type: "work",
    title: "Software Development Engineer",
    company: "magicpin (Samast Technologies Pvt. Ltd.)",
    location: "Gurugram, India",
    period: "Apr 2025 - Present",
    current: true,
    description: [
      "Built an LLM-powered evaluation system for the Vera AI Challenge with automated judge bots and scoring workflows — supporting a hiring funnel of 27,780 visits and 1,194 submissions",
      "Owned monetization, payment, and CRM lifecycle systems, eliminating inconsistent state transitions and reducing revenue leakage across transaction pipelines",
      "Fixed the auto-renewal system, driving a 70–80% increase in successful renewals (earned the company MVP award, Nov 2025)",
      "Built a maker-checker approval dashboard for MFP, Save, Loan, and Refunds — processing 40,000+ MIDs in MFP mode",
      "Optimized CRM database queries, cutting CPU usage from 70–80% to <30% and infra cost by ~₹1.5 lakh/month",
      "Engineered mobile-first field-ops systems — 24x7 real-time BD location tracking, notifications, and incentive dashboards across PHP, Node.js, and Go services with Redis, Elasticsearch, and Grafana",
    ],
  },
  {
    id: "mountblue",
    type: "work",
    title: "Software Developer Trainee",
    company: "MountBlue Technologies",
    location: "Bangalore, India",
    period: "Nov 2024 - Apr 2025",
    description: [
      "Developed full-stack applications — backend systems, REST APIs, and scalable architecture with responsive UIs",
      "Implemented authentication flows, database design, CRUD operations, and third-party API integrations",
      "Worked in agile teams with code reviews and clean coding practices",
    ],
  },
  {
    id: "chitkara",
    type: "education",
    title: "B.E. in Computer Science & Engineering",
    company: "Chitkara Institute of Engineering and Technology",
    location: "Rajpura, India",
    period: "2020 - 2024",
    description: [
      "Graduated with a CGPA of 9.85",
      "Focused on software development, algorithms, and data structures",
      "Completed projects in web development, databases, and system design",
      "Active participation in coding competitions and hackathons",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20">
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
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            A timeline of my professional experience and education in software development.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className="flex-1 md:w-1/2">
                  <div
                    className={`ml-8 md:ml-0 ${
                      index % 2 === 0 ? "md:mr-12" : "md:ml-12"
                    }`}
                  >
                    <motion.div
                      className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
                      whileHover={{ y: -4 }}
                    >
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className={`p-3 rounded-xl ${
                            exp.type === "work"
                              ? "bg-primary/10 text-primary"
                              : "bg-accent/10 text-accent"
                          }`}
                        >
                          {exp.type === "work" ? (
                            <Briefcase className="w-5 h-5" />
                          ) : (
                            <GraduationCap className="w-5 h-5" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-card-foreground">
                              {exp.title}
                            </h3>
                            {exp.current && (
                              <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-medium">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-primary font-medium">{exp.company}</p>
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-4">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </span>
                      </div>

                      {/* Description */}
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <motion.div
                    className={`w-4 h-4 rounded-full border-4 ${
                      exp.current
                        ? "bg-primary border-primary/30"
                        : "bg-card border-border"
                    }`}
                    whileHover={{ scale: 1.2 }}
                  />
                </div>

                {/* Empty Space for Alignment */}
                <div className="hidden md:block flex-1 md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
