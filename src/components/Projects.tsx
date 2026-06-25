"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Github,
  ExternalLink,
  Lock,
  X,
  Layers,
  ArrowRight,
  GitlabIcon,
} from "lucide-react";

type ProjectCategory = "all" | "web" | "mobile" | "backend";

interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory[];
  tags: string[];
  githubUrl?: string;
  gitlabUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
  caseStudy?: {
    overview: string;
    challenge: string;
    solution: string;
    techStack: string[];
    highlights: string[];
  };
}

const projects: Project[] = [
  {
    id: "ai-car-inspection-copilot",
    title: "AI Car Inspection Copilot",
    description:
      "A realtime, multimodal AI inspection copilot built end-to-end for Cars24's Token'26 AI Hackathon — FastAPI backend with WebSocket streaming and agentic tool-calling.",
    category: ["backend", "web", "mobile"],
    tags: ["Python", "FastAPI", "OpenAI Realtime", "WebSockets", "AWS", "React Native"],
    githubUrl: "https://github.com/RahulGrover12/ai-car-inspection-copilot",
    caseStudy: {
      overview:
        "Selected as 1 of 50 builders from 4,000+ applicants for Cars24's Token'26 AI Hackathon (sponsored by AWS, OpenAI, ElevenLabs). Built a production-grade realtime AI inspection copilot end-to-end from scratch.",
      challenge:
        "Delivering a realtime, multimodal inspection experience with strict anti-fraud guarantees — validating identity, blocking plate mismatches, and gating evidence before it's accepted.",
      solution:
        "Architected a FastAPI backend with WebSocket streaming, a JSONB data model on RDS Postgres, and S3 media storage. Integrated multimodal LLMs via agentic tool-calling (8 functions) and an MCP tool registry exposing backend ops over JSON-RPC, with a two-stage VLM→SLM evidence gate. Deployed on AWS with Docker.",
      techStack: [
        "Python",
        "FastAPI",
        "OpenAI Realtime",
        "WebSockets",
        "RDS Postgres",
        "AWS S3",
        "React Native",
        "TypeScript",
        "MCP",
        "Docker",
      ],
      highlights: [
        "Realtime WebSocket streaming backend built from scratch",
        "Agentic tool-calling across 8 functions + MCP tool registry over JSON-RPC",
        "Two-stage VLM→SLM evidence gate with anti-fraud checks",
        "Identity cross-validation and plate-mismatch blocking",
        "Deployed on AWS with Docker",
      ],
    },
  },
  {
    id: "vera-ai-challenge",
    title: "Vera AI Challenge — LLM Evaluation System",
    description:
      "An LLM-powered evaluation system with automated judge bots and scoring workflows, supporting a hiring funnel of 27,780 visits and 1,194 submissions at magicpin.",
    category: ["backend", "web"],
    tags: ["LLM", "Python", "Node.js", "AI Agents", "Scoring Workflows"],
    liveUrl: "https://magicpin.com/vera/ai-challenge",
    isPrivate: true,
    caseStudy: {
      overview:
        "Designed and deployed an LLM-powered evaluation system for magicpin's Vera AI Challenge, automating candidate scoring at scale.",
      challenge:
        "Evaluating a high-volume hiring funnel (27,780 visits, 5,146 downloads, 1,194 submissions) consistently and fairly without manual review bottlenecks.",
      solution:
        "Built automated judge bots and scoring workflows powered by LLMs, standardizing evaluation criteria and producing reliable, repeatable scores across all submissions.",
      techStack: ["LLMs", "Python", "Node.js", "Prompt Engineering", "MySQL"],
      highlights: [
        "Automated judge bots for consistent scoring",
        "Handled a funnel of 27,780 visits and 1,194 submissions",
        "Repeatable, criteria-driven LLM evaluation",
        "Reduced manual review overhead",
      ],
    },
  },
  {
    id: "auto-renewal-system",
    title: "Auto-Renewal System",
    description:
      "Revenue-critical auto-renewal system overhaul that drove a 70–80% increase in successful renewals — earned the company MVP award (Nov 2025).",
    category: ["backend"],
    tags: ["Node.js", "Go", "PHP", "MySQL", "Redis"],
    isPrivate: true,
    caseStudy: {
      overview:
        "Owned and fixed critical issues in magicpin's auto-renewal system, directly improving recurring cash collection.",
      challenge:
        "Failed and inconsistent renewals were leaking recurring revenue and forcing heavy manual follow-ups.",
      solution:
        "Diagnosed and fixed the renewal pipeline, eliminating inconsistent state transitions and improving reliability — driving a 70–80% increase in successful renewals while reducing manual follow-ups.",
      techStack: ["Node.js", "Go", "PHP", "MySQL", "Redis"],
      highlights: [
        "70–80% increase in successful renewals",
        "Improved recurring cash collection",
        "Eliminated inconsistent state transitions",
        "Earned the company MVP award (Nov 2025)",
      ],
    },
  },
  {
    id: "maker-checker-dashboard",
    title: "Maker-Checker Approval Dashboard",
    description:
      "A mobile-first maker-checker approval dashboard for MFP, Save, Loan, and Refunds — processed 40,000+ MIDs in MFP mode with full traceability.",
    category: ["mobile", "web", "backend"],
    tags: ["React Native", "Node.js", "MySQL", "REST APIs"],
    isPrivate: true,
    caseStudy: {
      overview:
        "Built a maker-checker approval dashboard enabling mobile-based approval workflows across multiple financial operations at magicpin.",
      challenge:
        "High-volume approval operations needed strong control and traceability without slowing teams down.",
      solution:
        "Delivered mobile-first workflows for MFP, Save, Loan, and Refunds with a maker-checker control model, processing 40,000+ MIDs in MFP mode while improving control and auditability.",
      techStack: ["React Native", "Node.js", "MySQL", "REST APIs"],
      highlights: [
        "Mobile-based maker-checker approval flows",
        "Covers MFP, Save, Loan, and Refunds",
        "Processed 40,000+ MIDs in MFP mode",
        "Improved control and traceability",
      ],
    },
  },
  {
    id: "bd-field-ops",
    title: "BD Field-Ops & Incentive Systems",
    description:
      "Mobile-first field-operations systems — 24x7 real-time BD location tracking, notifications, and incentive dashboards — reducing field-claim fraud risk.",
    category: ["mobile", "backend"],
    tags: ["React Native", "Node.js", "Go", "Realtime", "Elasticsearch"],
    isPrivate: true,
    caseStudy: {
      overview:
        "Engineered mobile-first field-operations systems for magicpin's business-development teams.",
      challenge:
        "Field claims and execution authenticity were hard to verify, creating fraud risk and limited visibility across teams.",
      solution:
        "Built 24x7 real-time BD location tracking, notifications, and incentive dashboards across Node.js and Go services with Redis, Elasticsearch, and Grafana — reducing fraud risk and improving productivity and visibility.",
      techStack: ["React Native", "Node.js", "Go", "Redis", "Elasticsearch", "Grafana"],
      highlights: [
        "24x7 real-time BD location tracking",
        "Notifications and incentive dashboards",
        "Reduced field-claim fraud risk",
        "Improved execution authenticity and visibility",
      ],
    },
  },
  {
    id: "discord-clone",
    title: "Discord Clone",
    description:
      "A full-stack real-time chat application with servers, channels, voice calls, and direct messaging. Built with modern web technologies.",
    category: ["web", "backend"],
    tags: ["Next.js", "Socket.io", "Prisma", "PostgreSQL", "Tailwind"],
    githubUrl: "https://github.com/RahulGrover12/discord-clone",
    caseStudy: {
      overview:
        "Built a feature-rich Discord clone with real-time messaging, server management, and video calls.",
      challenge:
        "Creating a scalable real-time messaging system that handles thousands of concurrent connections with low latency.",
      solution:
        "Implemented Socket.io for real-time communication, used PostgreSQL with Prisma for efficient data management, and deployed on a scalable infrastructure.",
      techStack: [
        "Next.js 14",
        "Socket.io",
        "Prisma ORM",
        "PostgreSQL",
        "Tailwind CSS",
        "Clerk Auth",
        "UploadThing",
      ],
      highlights: [
        "Real-time text, audio, and video messaging",
        "Server and channel management system",
        "Role-based access control",
        "File sharing and attachments",
        "Responsive design for all devices",
      ],
    },
  },
  {
    id: "todoist-clone",
    title: "Todoist Clone",
    description:
      "A productivity-focused task management app with projects, labels, filters, and intuitive task organization.",
    category: ["web"],
    tags: ["React", "JavaScript", "Axios", "CSS", "REST API"],
    githubUrl: "https://github.com/RahulGrover12/todoist-rahul",
    caseStudy: {
      overview:
        "Developed a Todoist-inspired task manager focusing on intuitive UX and powerful organization features.",
      challenge:
        "Building a responsive task management interface with seamless API integration and state management.",
      solution:
        "Used React with Axios for API communication and implemented clean component architecture for maintainable code.",
      techStack: [
        "React",
        "JavaScript",
        "Axios",
        "CSS",
        "REST API",
      ],
      highlights: [
        "Task creation and management",
        "Project organization",
        "Priority levels and due dates",
        "Clean, intuitive interface",
        "Responsive design",
      ],
    },
  },
  {
    id: "task-manager-api",
    title: "Task Manager API",
    description:
      "A RESTful backend API for task management with Node.js, Express, and MySQL. Features CRUD operations, authentication, and data validation.",
    category: ["backend"],
    tags: ["Node.js", "Express", "MySQL", "REST API", "JavaScript"],
    githubUrl: "https://github.com/RahulGrover12/task-manager-api",
    caseStudy: {
      overview:
        "Built a robust REST API for task management with proper authentication and database integration.",
      challenge:
        "Designing a scalable API architecture with proper error handling and data validation.",
      solution:
        "Implemented Express.js with MySQL for data persistence, added middleware for authentication, and created comprehensive error handling.",
      techStack: [
        "Node.js",
        "Express.js",
        "MySQL",
        "REST API",
        "JWT",
      ],
      highlights: [
        "Full CRUD operations for tasks",
        "User authentication",
        "MySQL database integration",
        "Input validation and sanitization",
        "Error handling middleware",
      ],
    },
  },
  {
    id: "backend-automation",
    title: "Backend Automation & API Integrations",
    description:
      "Enterprise-level backend automation systems and third-party API integrations for data synchronization and workflow automation.",
    category: ["backend"],
    tags: ["Node.js", "Go", "PHP", "REST APIs", "MySQL", "Cron"],
    isPrivate: true,
    caseStudy: {
      overview:
        "Developed multiple backend automation systems for enterprise clients, handling data synchronization, workflow automation, and API integrations.",
      challenge:
        "Integrating disparate systems with varying data formats, handling rate limits, and ensuring data consistency across platforms.",
      solution:
        "Built robust middleware layers with retry mechanisms, implemented queue-based processing for high-volume operations, and created comprehensive logging for debugging.",
      techStack: [
        "Node.js",
        "Go",
        "PHP",
        "MySQL",
        "Redis",
        "REST APIs",
        "Webhooks",
      ],
      highlights: [
        "Automated data sync between CRM and external systems",
        "Rate-limit-aware API integrations",
        "Queue-based job processing",
        "Comprehensive error handling and logging",
        "Performance optimization reducing sync times by 60%",
      ],
    },
  },
];

const filterOptions: { label: string; value: ProjectCategory }[] = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "Backend", value: "backend" },
];

export function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesFilter =
      activeFilter === "all" || project.category.includes(activeFilter);

    return matchesSearch && matchesFilter;
  });

  return (
    <section id="projects" className="py-20 bg-secondary/30">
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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            A selection of projects showcasing my experience with full-stack development,
            backend systems, and applied AI.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-10"
        >
          {/* Search Bar */}
          <div className="relative w-full sm:w-auto sm:flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {filterOptions.map((option) => (
              <motion.button
                key={option.value}
                onClick={() => setActiveFilter(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === option.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted hover:border-primary/50 hover:text-foreground"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <motion.div
                  className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
                  whileHover={{ y: -4 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground">
                          {project.title}
                        </h3>
                        {project.isPrivate && (
                          <span className="inline-flex items-center gap-1 text-xs text-muted">
                            <Lock className="w-3 h-3" />
                            NDA / Private
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-secondary text-xs text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-1 rounded-md bg-secondary text-xs text-muted">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    {project.githubUrl && !project.isPrivate && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-muted transition-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="View on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                    )}
                    {project.gitlabUrl && !project.isPrivate && (
                      <motion.a
                        href={project.gitlabUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-muted transition-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="View on GitLab"
                      >
                        <GitlabIcon className="w-4 h-4" />
                      </motion.a>
                    )}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-muted transition-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="View live demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    )}
                    {project.caseStudy && (
                      <motion.button
                        onClick={() => setSelectedProject(project)}
                        className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Case Study
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted">No projects found matching your criteria.</p>
          </motion.div>
        )}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && selectedProject.caseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-card border border-border shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-muted transition-all z-10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-card-foreground">
                      {selectedProject.title}
                    </h3>
                    {selectedProject.isPrivate && (
                      <span className="inline-flex items-center gap-1 text-sm text-muted">
                        <Lock className="w-4 h-4" />
                        NDA / Private Project
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  {/* Overview */}
                  <div>
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                      Overview
                    </h4>
                    <p className="text-muted">
                      {selectedProject.caseStudy.overview}
                    </p>
                  </div>

                  {/* Challenge */}
                  <div>
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                      The Challenge
                    </h4>
                    <p className="text-muted">
                      {selectedProject.caseStudy.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                      The Solution
                    </h4>
                    <p className="text-muted">
                      {selectedProject.caseStudy.solution}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.caseStudy.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-secondary text-sm text-secondary-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.caseStudy.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-muted"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
